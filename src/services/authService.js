/* eslint-disable no-useless-catch */
import {
  createUserWithEmailAndPassword,
  EmailAuthProvider,
  onAuthStateChanged,
  reauthenticateWithCredential,
  signInWithEmailAndPassword,
  signOut,
  updateEmail,
  updatePassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase/firebase";
export class AuthService {
  // for creating user account
  async createAccount({ email, password, name }) {
    try {
      const userCredentials = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      if (userCredentials.user) {
        await updateProfile(userCredentials.user, {
          displayName: name,
        });
      }

      return {
        name: userCredentials.user.displayName,
        email: userCredentials.user.email,
        id: userCredentials.user.uid,
      };
    } catch (error) {
      throw error;
    }
  }

  // for login user
  async loginToAccount({ email, password }) {
    try {
      const userCredentials = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      if (userCredentials.user) {
        return {
          name: userCredentials.user.displayName,
          email: userCredentials.user.email,
          id: userCredentials.user.uid,
          photoUrl: userCredentials.photoURL,
        };
      }
      return null;
    } catch (error) {
      throw error;
    }
  }

  // for current user
  async currentUser() {
    return new Promise((resolve, reject) => {
      try {
        onAuthStateChanged(auth, (user) => {
          if (user) {
            resolve({
              name: user.displayName,
              email: user.email,
              id: user.uid,
              photoUrl: user.photoURL,
            });
          } else {
            resolve(null);
          }
        });
      } catch (error) {
        reject(error);
      }
    });
  }

  // for user logout
  async logoutUser() {
    try {
      await signOut(auth);
      return { logout: true };
    } catch (error) {
      throw error;
    }
  }

  // for user update profile

  async updateNameAndEmail(data) {
    console.log(data);

    const { name, email, password } = data;
    let oldPassword;
    if (password) {
      oldPassword = password;
    }

    try {
      if (!auth.currentUser) {
        throw new Error("No user is signed in");
      }

      const user = auth.currentUser;

      // 1. Re-authenticate with old password
      if (oldPassword) {
        console.log("getting");

        const credential = EmailAuthProvider.credential(
          user.email,
          oldPassword
        );
        await reauthenticateWithCredential(user, credential);
      }

      //  Update email
      if (email && email !== user.email) {
        console.log("emialUpdate");
        console.log("Providers:", user.providerData);
        console.log("Provider ID:", user.providerData[0]?.providerId);
        console.log("Current Email:", user.email);

        await updateEmail(user, email);
      }

      //  Update display name
      if (name) {
        await updateProfile(user, { displayName: name });
      }

      return {
        name,
        email,
      };
    } catch (error) {
      // if (error.code === "auth/wrong-password") {
      //   console.error("Old password is incorrect.");
      // }
      //  else {
      console.error("Error updating profile:", error.message, error.code);
      // }
    }
  }
  async updatePassword(data) {
    const { oldPassword, newPassword } = data;
    try {
      if (!auth.currentUser) {
        throw new Error("No user is signed in");
      }

      const user = auth.currentUser;

      // 1. Re-authenticate with old password
      const credential = EmailAuthProvider.credential(user.email, oldPassword);
      await reauthenticateWithCredential(user, credential);

      // 3. Update password
      if (newPassword) {
        await updatePassword(user, newPassword);
      }

      console.log("Profile updated successfully!");
    } catch (error) {
      if (error.code === "auth/wrong-password") {
        console.error("Old password is incorrect.");
      } else {
        console.error("Error updating profile:", error.message);
      }
    }
  }
}

const authService = new AuthService();
export default authService;
