// import firebase from 'firebase';
// import {firebaseConfig} from '../config/firebaseConfig';
// export class StorageService {

//   constructor() {
//   }

//   async uploadVideoFileAndGetUrl(file: File, userId: string) {
//     try {
//       if (!firebase.apps.length) {
//         firebase.initializeApp(firebaseConfig);
//       }

//       let path = userId + '/videos/' + file.name;
//       const storageRef = firebase.storage().ref();
//       // Create the file metadata
//       const metadata = {
//         contentType: file.type,
//         cacheControl: 'public,max-age=300',
//       };

//       const fileRef = storageRef.child(path);

//       const uploadTaskSnapshot = await fileRef.put(file, metadata);

//       const downloadURL = await uploadTaskSnapshot.ref.getDownloadURL();

//       if (downloadURL.startsWith('http')) {
//         return { Success: true, Data: downloadURL };
//       } else {
//         return { Success: false, Data: 'Upload unsuccessful' };
//       }
//     } catch (e) {
//       return { Success: false, Data: e };
//     }
//   }

//   async uploadBase64ImageAndGetUrl(file: string, rootPath: string, fileName: string) {
//     try {
//       if (!firebase.apps.length) {
//         firebase.initializeApp(firebaseConfig);
//       }
//       let path = rootPath + '/images/' + fileName;
//       const storageRef = firebase.storage().ref();
//       // Create the file metadata
//       const metadata = {
//         contentType: 'image/*',
//         cacheControl: 'public,max-age=300',
//       };

//       const fileRef = storageRef.child(path);

//       let strImage = file.replace(/^data:image\/[a-z]+;base64,/, '');

//       const uploadTaskSnapshot = await fileRef.putString(strImage, 'base64', { contentType: 'image/*' });

//       const downloadURL = await uploadTaskSnapshot.ref.getDownloadURL();

//       if (downloadURL.startsWith('http')) {
//         return { Success: true, Data: downloadURL };
//       } else {
//         return { Success: false, Data: 'Upload unsuccessful' };
//       }
//     } catch (e) {
//       return { Success: false, Data: e };
//     }
//   }

//   async uploadBase64ImageFileAndGetUrl(file: string, fileName: string) {
//     try {
//       if (!firebase.apps.length) {
//         firebase.initializeApp(firebaseConfig);
//       }
//       let path = 'images/' + fileName;
//       const storageRef = firebase.storage().ref();
//       // Create the file metadata
//       const metadata = {
//         contentType: 'image/*',
//         cacheControl: 'public,max-age=300',
//       };

//       const fileRef = storageRef.child(path);

//       let strImage = file.replace(/^data:image\/[a-z]+;base64,/, '');

//       const uploadTaskSnapshot = await fileRef.putString(strImage, 'base64', { contentType: 'image/*' });

//       const downloadURL = await uploadTaskSnapshot.ref.getDownloadURL();

//       if (downloadURL.startsWith('http')) {
//         return { Success: true, Data: downloadURL };
//       } else {
//         return { Success: false, Data: 'Upload unsuccessful' };
//       }
//     } catch (e) {
//       return { Success: false, Data: e };
//     }
//   }

//   // update firebase storage file metadata from download url
//   async updateFileMetadataFromDownloadUrl(downloadUrl: string) {
//     try {
//       if (!firebase.apps.length) {
//         firebase.initializeApp(firebaseConfig);
//       }

//       const metadata = {
//         contentType: 'image/*',
//         cacheControl: 'public,max-age=300',
//       };

//       const storageRef = firebase.storage().refFromURL(downloadUrl);

//       await storageRef.updateMetadata(metadata);

//       return { Success: true, Data: 'Update successful' };
//     } catch (e) {
//       return { Success: false, Data: e };
//     }
//   }
// }
