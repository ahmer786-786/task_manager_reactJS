/* eslint-disable no-useless-catch */
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { auth, db } from "../firebase/firebase";
import { format, parse } from "date-fns";

// const formatted = format(new Date("2025-08-06T14:10:37.227Z"), "yyyy/MM/dd");
// console.log(formatted); // 👉 "2025/08/06"

export class TasksService {
  // for creating task
  async createTask({ task, id }) {
    const { name, priority, dueDate, description } = task;
    const parsedDate = parse(dueDate, "yyyy-MM-dd", new Date());
    const formatedDate = format(parsedDate, "dd/MM/yyyy");
    try {
      const docRef = await addDoc(collection(db, "tasks"), {
        name,
        priority,
        dueDate: formatedDate,
        description,
        userId: id,
        status: "pending",
        createdAt: serverTimestamp(),
      });
      if (docRef) {
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            ...data,
            createdAt: format(
              new Date(data.createdAt?.toDate() || null),
              "dd/MM/yyyy"
            ),
          };
        }
      } else {
        return null;
      }
    } catch (error) {
      throw error;
    }
  }
  // for reading all tasks
  async getTasks() {
    
    try {
      const q = query(
        collection(db, "tasks"),
        where("userId", "==", auth.currentUser.uid)
      );
      const querySnapshot = await getDocs(q);
      
      const tasks = querySnapshot.docs.map((doc) => {
        const parsedDate = parse(doc.data().dueDate, "dd/MM/yyyy", new Date());
        const dueDate = format(parsedDate, "dd/MM/yyyy");
        return {
          id: doc.id,
          ...doc.data(),
          dueDate: dueDate,
          createdAt: format(
            new Date(doc.data().createdAt?.toDate() || null),
            "dd/MM/yyyy"
          ),
        };
      });
      if (tasks) {
        return tasks;
      } else {
        return null;
      }
    } catch (error) {
      throw error;
    }
  }
  // for updaing task
  async updateTask({ name, priority, dueDate, description, id }) {
    // Convert to Date object
    const parsedDate = parse(dueDate, "yyyy-MM-dd", new Date());
    const formatedDate = format(parsedDate, "dd/MM/yyyy");
    dueDate = formatedDate;

    const taskRef = doc(db, "tasks", id);

    const updatedData = {};

    const docSnap = await getDoc(taskRef);

    if (docSnap.exists()) {
      if (docSnap.data().name !== name) {
        updatedData.name = name;
      }
      if (docSnap.data().priority !== priority) {
        updatedData.priority = priority;
      }
      if (docSnap.data().dueDate !== dueDate) {
        updatedData.dueDate = dueDate;
      }
      if (docSnap.data().description !== description) {
        updatedData.description = description;
      }

      if (Object.keys(updatedData).length !== 0) {
        try {
          await updateDoc(taskRef, updatedData);
          updatedData.id = id;
          return updatedData;
        } catch (error) {
          throw error;
        }
      } else {
        return {
          sameData: true,
        };
      }
    } else {
      return null;
    }
  }

  // for task statusupdate
  async updateTaskStatus({ status, id }) {
    let isToUpdate = false;
    const docRef = doc(db, "tasks", id);
    const snapShot = await getDoc(docRef);

    if (snapShot.exists()) {
      if (snapShot.data().status && snapShot.data().status !== status) {
        isToUpdate = true;
      }
    }

    if (isToUpdate) {
      try {
        await updateDoc(docRef, { status });

        return {
          id,
          status,
        };
      } catch (error) {
        throw error;
      }
    } else {
      return { sameStatus: true };
    }
  }

  // for creating task
  async deleteTask(id) {
    try {
      await deleteDoc(doc(db, "tasks", id));
      return id;
    } catch (error) {
      throw error;
    }
  }
}

const tasksService = new TasksService();
export default tasksService;
