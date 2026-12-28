import { FolderOpenIcon, LayersIcon, PlusIcon } from "lucide-react";
import { screenStore } from "../../store/screen-store.ts";
import { t } from "../../translations/t.ts";
import { DropdownOrVault } from "../../ui/dropdown-or-vault.tsx";
import { AnkiIcon } from "../anki-import/anki-icon.tsx";

export function AddMenu() {
  return (
    <DropdownOrVault
      className="relative"
      trigger={(openMenu) => (
        <button
          type="button"
          title={t("add")}
          className="flex size-11 items-center justify-center text-hint active:scale-90"
          onClick={openMenu}
        >
          <PlusIcon className="size-7" />
        </button>
      )}
      options={[
        {
          icon: <LayersIcon className="size-5 text-hint" />,
          text: t("new_deck"),
          onClick: () => screenStore.push({ type: "deckForm" }),
        },
        {
          icon: <FolderOpenIcon className="size-5 text-hint" />,
          text: t("new_folder"),
          onClick: () => screenStore.push({ type: "folderForm" }),
        },
        {
          icon: <AnkiIcon className="size-5 text-hint" />,
          text: t("anki_import_entry_button"),
          onClick: () => screenStore.push({ type: "ankiImport" }),
        },
      ]}
    />
  );
}
