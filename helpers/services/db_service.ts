import firebase from 'firebase/app';
import firestore from 'firebase/firestore';
import {firebaseConfig} from '../config/firebaseConfig';
export class DbService {

  constructor() {
  }

  async getTestData() {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      const data = await response.json();
      return { Success: true, Data: data };
    } catch (error) {
      return { Success: false, Message: JSON.stringify(error) };
    }
  }

  // async save(collection: string, id: any, obj: any) {
  //   if (!firebase.getApp()) {
  //     firebase.initializeApp(firebaseConfig);
  //   }
  //   const collectionReference = firestore.collection(collection);
  //   try {
  //     let data;
  //     data = await collectionReference
  //       .doc(id)
  //       .set(Object.assign({}, obj))
  //       .then((res: any) => {
  //         return { Success: true, Message: 'Successfully saved' };
  //       })
  //       .catch((error: any) => {
  //         return { Success: false, Message: error };
  //       });
  //     return data;
  //   } catch (err) {
  //     return { Success: false, Message: err };
  //   }
  // }

  // async update(collection: string, id: any, obj: any) {
  //   if (!firebase.apps.length) {
  //     firebase.initializeApp(firebaseConfig);
  //   }
  //   const collectionReference = firebase.firestore().collection(collection);
  //   try {
  //     let data;
  //     data = await collectionReference
  //       .doc(id)
  //       .update(Object.assign({}, obj))
  //       .then((res: any) => {
  //         return { Success: true, Message: 'Successfully updated' };
  //       })
  //       .catch((error: any) => {
  //         return { Success: false, Message: error };
  //       });
  //     return data;
  //   } catch (err) {
  //     return { Success: false, Message: err };
  //   }
  // }

  // async delete(collection: string, id: any) {
  //   if (!firebase.apps.length) {
  //     firebase.initializeApp(firebaseConfig);
  //   }
  //   const collectionReference = firebase.firestore().collection(collection);
  //   try {
  //     let data;
  //     data = await collectionReference
  //       .doc(id)
  //       .delete()
  //       .then((res: any) => {
  //         return { Success: true, Message: 'Successfully deleted' };
  //       })
  //       .catch((error: any) => {
  //         return { Success: false, Message: error };
  //       });
  //     return data;
  //   } catch (err) {
  //     return { Success: false, Message: err };
  //   }
  // }

  // async getDocument(collection: string, id: any) {
  //   if (!firebase.apps.length) {
  //     firebase.initializeApp(firebaseConfig);
  //   }
  //   const collectionReference = firebase.firestore().collection(collection);
  //   try {
  //     let data = await collectionReference
  //       .doc(id)
  //       .get()
  //       .then((doc: any) => {
  //         if (doc) {
  //           console.log(doc.data());
  //           return { Success: true, Data: doc.data() };
  //         } else {
  //           return { Success: false, Data: 'No document found by id:' + id };
  //         }
  //       })
  //       .catch((error: any) => {
  //         return { Success: false, Data: error };
  //       });
  //     return data;
  //   } catch (err) {
  //     return { Success: false, Data: err };
  //   }
  // }

  // async getDocumentsByFilter(col: string, filter: any, lastKey: number, limit: number): Promise<any> {
  //   // return {Success:false,Data:[]};
  //   if (!firebase.apps.length) {
  //     firebase.initializeApp(firebaseConfig);
  //   }
  //   let collectionReference = this.getCollection(col);
  //   try {
  //     if (lastKey == 0) {
  //       lastKey = new Date().getTime();
  //     }
  //     let data = [];

  //     if (filter) {
  //       let filters = Object.keys(filter);
  //       for (let i = 0; i < filters.length; i++) {
  //         const element = filters[i];
  //         collectionReference = collectionReference.where(element, '>=', filter[element]).orderBy(element, 'asc');
  //       }
  //     }

  //     collectionReference = collectionReference.orderBy('lastModified', 'desc').startAfter(lastKey);
  //     collectionReference = collectionReference.limit(limit);
  //     let docSnap = await collectionReference.get();

  //     for (let doc of docSnap.docs) {
  //       data.push(doc.data());
  //     }
  //     return { Success: true, Data: data };
  //   } catch (err) {
  //     console.log(err);
  //     return { Success: false, Data: err };
  //   }
  // }

  // getCollection(collectionName: string): firebase.firestore.Query<firebase.firestore.DocumentData> {
  //   if (!firebase.apps.length) {
  //     firebase.initializeApp(firebaseConfig);
  //   }
  //   return firebase.firestore().collection(collectionName);
  // }
}
