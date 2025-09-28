import { Client, Storage, ID, Account } from "appwrite";
import {
  APPWRITE_BUCKET_ID,
  APPWRITE_ENDPOINT,
  APPWRITE_PROJECT_ID,
} from "../config/conf";
import { updateProfile } from "firebase/auth";
import { auth, db } from "../firebase/firebase";
import {
  addDoc,
  collection,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";

export class FileUploadService {
  constructor() {
    this.client = new Client()
      .setEndpoint(APPWRITE_ENDPOINT)
      .setProject(APPWRITE_PROJECT_ID);
    this.account = new Account(this.client);
    this.storage = new Storage(this.client);
  }

  async createFile(file) {
    if (!auth.currentUser) throw new Error("No user logged In");
    // eslint-disable-next-line no-useless-catch
    try {
      const res = await this.storage.createFile(
        APPWRITE_BUCKET_ID,
        ID.unique(),
        file
      );
      const fileUrl = this.storage.getFileView(APPWRITE_BUCKET_ID, res.$id);

      if (fileUrl) {
        await updateProfile(auth.currentUser, {
          photoURL: fileUrl,
        });

        const docRef = await addDoc(collection(db, "users"), {
          userId: auth.currentUser.uid,
          imageId: res.$id,
        });

        if (docRef) {
          return fileUrl;
        }
      }
    } catch (error) {
      throw error;
    }
  }

  async updateTheFile(file) {
    const q = query(
      collection(db, "users"),
      where("userId", "==", auth.currentUser.uid)
    );
    const querySnapshot = await getDocs(q);

    const fileExist = querySnapshot.docs[0];
    const userDocRef = fileExist.ref;

    if (fileExist.exists()) {
      const oldFileId = fileExist.data().imageId;
      if (oldFileId) {
        // eslint-disable-next-line no-useless-catch
        try {
          await this.storage.deleteFile(APPWRITE_BUCKET_ID, `${oldFileId}`);
        } catch (error) {
          throw error;
        }
      }
    }
    const res = await this.storage.createFile(
      APPWRITE_BUCKET_ID,
      ID.unique(),
      file
    );
    const fileUrl = this.storage.getFileView(APPWRITE_BUCKET_ID, res.$id);

    if (fileUrl) {
      
      await updateProfile(auth.currentUser, {
        photoURL: fileUrl,
      });

      await updateDoc(userDocRef, {
        imageId: res.$id,
      });
    }

    return fileUrl;
  }
}

const fileService = new FileUploadService();

export default fileService;
