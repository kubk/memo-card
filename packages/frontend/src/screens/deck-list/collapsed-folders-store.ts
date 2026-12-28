import { makeAutoObservable } from "mobx";
import { makePersistable } from "mobx-persist-store";
import { getStorageAdapter } from "../../lib/platform/storage-adapter.ts";

class CollapsedFoldersStore {
  folderIds: string[] = [];

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
    makePersistable(this, {
      name: "collapsedFolders",
      properties: ["folderIds"],
      storage: getStorageAdapter(),
    });
  }

  toggle(folderId: string) {
    this.folderIds = this.folderIds.includes(folderId)
      ? this.folderIds.filter((id) => id !== folderId)
      : [...this.folderIds, folderId];
  }
}

export const collapsedFoldersStore = new CollapsedFoldersStore();
