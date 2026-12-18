import {
  BooleanField,
  BooleanToggle,
  formTouchAll,
  formUnTouchAll,
  isFormDirty,
  isFormEmpty,
  isFormValid,
  TextField,
} from "mobx-form-lite";
import { makeAutoObservable, reaction } from "mobx";
import { screenStore } from "../../../../store/screen-store.ts";
import { DeckFormRoute } from "../../../../store/routing/route-types.ts";
import { deckListStore } from "../../../../store/deck-list-store.ts";
import { appLoaderStore } from "../../../../store/app-loader-store.ts";
import { showConfirm } from "../../../../lib/platform/show-confirm.ts";
import { DeckCardDbType, DeckWithCardsDbType, SpeakLanguage } from "api";
import { CardInnerScreenType } from "./card-preview-types.ts";
import { makeMutation } from "mobx-query-lite";
import { notifyError } from "../../../shared/snackbar/snackbar.tsx";
import { assert } from "api";
import { t } from "../../../../translations/t.ts";
import { api } from "../../../../api/trpc-api.ts";
import {
  getCardQuery,
  queryCards,
  toCardQueryParams,
} from "../../../../store/routing/card-query.ts";
import { MoveToDeckSelectorStore } from "../../deck-form/store/move-to-deck-selector-store.tsx";
import {
  CardFormType,
  createFrontCardField,
  createBackCardField,
  createAnswerTypeField,
  createAnswerListField,
  createAnswerForm,
  createCardForm,
} from "../../deck-form/store/deck-form-store.ts";
import { platform } from "../../../../lib/platform/platform.ts";
import { notifyNewCards } from "../notify-new-cards.ts";
import { wysiwygStore } from "../../../../store/wysiwyg-store.ts";

type DeckCardOptions = DeckCardDbType["options"];
type DeckSpeakField = NonNullable<DeckWithCardsDbType["speakField"]>;

export class CardFormStore {
  cardForm: CardFormType | null = null;
  cardAddMutation = makeMutation(api.card.add.mutate);
  cardUpdateMutation = makeMutation(api.card.update.mutate);
  cardDeleteMutation = makeMutation(api.card.delete.mutate);
  cardInnerScreen = new TextField<CardInnerScreenType>(null);
  moveToDeckStore = new MoveToDeckSelectorStore();
  cardTypeModal = new BooleanToggle(false);
  private disposeCardIdReaction: () => void;

  constructor() {
    makeAutoObservable<this, "disposeCardIdReaction">(
      this,
      {
        onQuitCard: false,
        disposeCardIdReaction: false,
      },
      { autoBind: true },
    );

    this.disposeCardIdReaction = reaction(
      () => this.cardId,
      () => this.loadForm(),
    );
  }

  dispose() {
    this.disposeCardIdReaction();
  }

  get deckId(): string | undefined {
    const screen = screenStore.screen;
    return screen.type === "deckForm" ? screen.deckId : undefined;
  }

  get cardId(): number | "new" | undefined {
    const screen = screenStore.screen;
    return screen.type === "deckForm" ? screen.cardId : undefined;
  }

  get cardFormType(): "new" | "edit" | undefined {
    if (this.cardId === undefined) {
      return undefined;
    }
    return this.cardId === "new" ? "new" : "edit";
  }

  get isSending() {
    return (
      this.cardAddMutation.isPending ||
      this.cardUpdateMutation.isPending ||
      this.cardDeleteMutation.isPending
    );
  }

  private get deck() {
    if (!this.deckId) return undefined;
    return deckListStore.searchDeckWithCardsById(this.deckId);
  }

  get speakingCardsLocale(): SpeakLanguage | null {
    return this.deck?.speakLocale ?? null;
  }

  get speakingCardsField(): DeckSpeakField | null {
    return this.deck?.speakField ?? null;
  }

  get speakingCardsFrontAfterAnswer() {
    return this.deck?.speakFrontAfterAnswer ?? false;
  }

  get isSpeakingCardsEnabled() {
    return Boolean(this.speakingCardsLocale && this.speakingCardsField);
  }

  get voiceRecordingUrl() {
    return this.cardForm?.options.value?.voice ?? null;
  }

  get effectiveSpeakField() {
    return this.cardForm?.options.value?.speakField ?? this.speakingCardsField;
  }

  setSpeakField(speakField: DeckSpeakField) {
    if (!this.cardForm) return;
    this.cardForm.options.onChange({
      ...this.cardForm.options.value,
      speakField,
    });
  }

  openDeckSpeakingSettings() {
    this.onQuitCard(() => {
      if (!this.deckId) return;
      this.cardInnerScreen.onChange(null);
      screenStore.push({ type: "speakingCards", deckId: this.deckId });
    });
  }

  private get deckCards(): CardFormType[] {
    const deck = this.deck;
    if (!deck) return [];
    return deck.deckCards.map((card) =>
      createCardForm(card, () => this.cardForm),
    );
  }

  get filteredCards() {
    const deck = this.deck;
    if (!deck) return [];

    const createdAtById = new Map(
      deck.deckCards.map((card) => [card.id, card.createdAt]),
    );
    return queryCards(
      this.deckCards,
      getCardQuery(screenStore.screen),
      (card) => ({
        front: card.front.value,
        back: card.back.value,
        createdAt: card.id ? (createdAtById.get(card.id) ?? null) : null,
      }),
    );
  }

  loadForm() {
    if (this.cardId === "new") {
      this.cardForm = this.createEmptyCardForm();
      return;
    }
    if (!this.cardId) return;

    const existingCard = this.deckCards.find((c) => c.id === this.cardId);
    if (!existingCard) return;

    this.cardForm = this.createCardFormFromData(existingCard);
  }

  private createEmptyCardForm(): CardFormType {
    return {
      front: createFrontCardField(""),
      back: createBackCardField("", () => this.cardForm),
      example: new TextField(""),
      answerType: createAnswerTypeField(),
      options: new TextField<DeckCardOptions>(null),
      answers: createAnswerListField([], () => this.cardForm),
    };
  }

  private createCardFormFromData(card: CardFormType): CardFormType {
    return {
      id: card.id,
      front: createFrontCardField(card.front.value),
      back: createBackCardField(card.back.value, () => this.cardForm),
      example: new TextField(card.example.value),
      answerType: createAnswerTypeField({
        answerType: card.answerType.value,
      } as DeckCardDbType),
      options: new TextField<DeckCardOptions>(card.options.value),
      answers: createAnswerListField(
        card.answers.value.map((answer) => ({
          id: answer.id,
          text: new TextField(answer.text.value),
          isCorrect: new BooleanField(answer.isCorrect.value),
        })),
        () => this.cardForm,
      ),
    };
  }

  private getFilterParams() {
    return toCardQueryParams(getCardQuery(screenStore.screen));
  }

  navigateToNewCard() {
    assert(this.deckId, "navigateToNewCard: deckId is empty");
    screenStore.replace({
      type: "deckForm",
      deckId: this.deckId,
      cardId: "new",
    });
  }

  editCardFormById(cardId?: number, useReplace = false) {
    if (!cardId || !this.deckId) {
      return;
    }
    const params: DeckFormRoute = {
      type: "deckForm",
      deckId: this.deckId,
      cardId,
      ...this.getFilterParams(),
    };
    if (useReplace) {
      screenStore.replace(params);
    } else {
      screenStore.push(params);
    }
  }

  async onSaveCard() {
    const isNewCard = this.cardFormType === "new";
    if (isNewCard) {
      await this.createCard();
    } else {
      await this.updateCard();
    }
  }

  private async createCard() {
    assert(this.deckId, "createCard: deckId is empty");
    assert(this.cardForm, "createCard: cardForm is empty");

    if (!isFormValid(this.cardForm)) {
      formTouchAll(this.cardForm);
      return;
    }

    const result = await this.cardAddMutation.mutateResult({
      deckId: this.deckId,
      card: {
        front: this.cardForm.front.value,
        back: this.cardForm.back.value,
        example: this.cardForm.example.value || null,
        answerType: this.cardForm.answerType.value,
        answers: this.cardForm.answers.value.map((a) => ({
          id: a.id,
          text: a.text.value,
          isCorrect: a.isCorrect.value,
        })),
      },
    });

    if (!result.ok) {
      notifyError({ e: result.error, info: "Error creating card" });
      return;
    }

    deckListStore.applyLibraryPatch(result.data.library);
    this.editCardFormById(result.data.createdCards[0].id, true);
    if (this.cardForm) {
      formUnTouchAll(this.cardForm);
    }
    notifyNewCards(result.data.createdCards);
  }

  private async updateCard() {
    assert(this.cardForm, "updateCard: cardForm is empty");
    assert(this.cardForm.id, "updateCard: cardId is empty");

    if (!isFormValid(this.cardForm)) {
      formTouchAll(this.cardForm);
      return;
    }

    const result = await this.cardUpdateMutation.mutateResult({
      id: this.cardForm.id,
      front: this.cardForm.front.value,
      back: this.cardForm.back.value,
      example: this.cardForm.example.value || null,
      answerType: this.cardForm.answerType.value,
      answers: this.cardForm.answers.value.map((a) => ({
        id: a.id,
        text: a.text.value,
        isCorrect: a.isCorrect.value,
      })),
      options: this.cardForm.options.value,
    });

    if (!result.ok) {
      notifyError({ e: result.error, info: "Error updating card" });
      return;
    }

    deckListStore.applyLibraryPatch(result.data.library);
    if (this.cardForm) {
      formUnTouchAll(this.cardForm);
    }
  }

  get isPreviousCardVisible() {
    if (!this.cardForm?.id || this.filteredCards.length < 1) {
      return false;
    }
    const isCurrentFirst = this.filteredCards[0].id === this.cardForm?.id;
    return !isCurrentFirst;
  }

  get isNextCardVisible() {
    if (!this.cardForm?.id || this.filteredCards.length < 1) {
      return false;
    }
    const isCurrentLast =
      this.filteredCards[this.filteredCards.length - 1].id ===
      this.cardForm?.id;
    return !isCurrentLast;
  }

  get isCardPreviewVisible() {
    return !!this.cardForm && isFormValid(this.cardForm);
  }

  get isMoveCardVisible() {
    return (
      !!this.cardForm?.id &&
      this.moveToDeckStore.availableDecksGrouped.length > 1
    );
  }

  onPreviousCard() {
    if (!this.isPreviousCardVisible) {
      return;
    }
    this.onQuitCard(() => {
      const currentCardIndex = this.filteredCards.findIndex(
        (card) => card.id === this.cardForm?.id,
      );
      const prevCard = this.filteredCards[currentCardIndex - 1];
      this.editCardFormById(prevCard.id, true);
    });
  }

  onOpenNewFromCard() {
    this.onQuitCard(() => {
      this.navigateToNewCard();
    });
  }

  onNextCard() {
    if (!this.isNextCardVisible) {
      return;
    }
    this.onQuitCard(() => {
      const currentCardIndex = this.filteredCards.findIndex(
        (card) => card.id === this.cardForm?.id,
      );
      const nextCard = this.filteredCards[currentCardIndex + 1];
      this.editCardFormById(nextCard.id, true);
    });
  }

  onBackCard() {
    this.onQuitCard(() => {
      screenStore.back();
    });
  }

  async onQuitCard(redirect: () => void) {
    assert(this.cardForm, "onCardBack: cardForm is empty");
    if (isFormEmpty(this.cardForm) || !isFormDirty(this.cardForm)) {
      redirect();
      return;
    }

    const confirmed = await showConfirm(t("deck_form_quit_card_confirm"));
    if (confirmed) {
      redirect();
    }
  }

  async markCardAsRemoved() {
    const confirmed = await showConfirm(t("deck_form_remove_card_confirm"));
    if (!confirmed) {
      return;
    }

    const selectedCard = this.cardForm;
    if (!selectedCard?.id) {
      return;
    }

    appLoaderStore.enable();

    try {
      const result = await this.cardDeleteMutation.mutateResult({
        ids: [selectedCard.id],
      });

      if (!result.ok) {
        notifyError({ e: result.error, info: "Error deleting card" });
        return;
      }

      deckListStore.applyLibraryPatch(result.data.library);
      screenStore.back();
    } finally {
      appLoaderStore.disable();
    }
  }

  openMoveCardSheet() {
    const cardId = this.cardForm?.id;
    const deckId = this.deckId;

    if (!cardId || !deckId) {
      return;
    }

    this.moveToDeckStore.open(deckId, [cardId], () => {
      screenStore.back();
    });
  }

  toggleAnswerCorrect(answerId: string) {
    if (!this.cardForm || this.cardForm.answerType.value !== "choice_single") {
      return;
    }

    const answerForm = this.cardForm.answers.value.find(
      (a) => a.id === answerId,
    );
    if (!answerForm) {
      return;
    }

    if (!answerForm.isCorrect.value) {
      this.cardForm.answers.value.forEach((inner) => {
        if (inner.id !== answerId) {
          inner.isCorrect.value = false;
        }
      });
    }
    answerForm.isCorrect.toggle();
    platform.haptic("selection");
  }

  deleteAnswer(answerId: string) {
    if (!this.cardForm || this.cardForm.answerType.value !== "choice_single") {
      return;
    }

    this.cardForm.answers.removeByCondition((a) => a.id === answerId);
    platform.haptic("selection");
  }

  addAnswer() {
    if (!this.cardForm || this.cardForm.answerType.value !== "choice_single") {
      return;
    }

    const answerForm = createAnswerForm();
    this.cardForm.answers.push(answerForm);
    platform.haptic("selection");
  }

  get isSaveVisible() {
    if (!this.cardForm) return;
    if (!isFormDirty(this.cardForm)) {
      return false;
    }
    if (this.moveToDeckStore.isOpen) {
      return false;
    }
    return wysiwygStore.bottomSheet === null;
  }
}
