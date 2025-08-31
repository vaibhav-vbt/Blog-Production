const conf = {
  appwriteEndpoint: String(import.meta.env.VITE_APPWRITE_ENDPOINT),
  appwriteProjectId: String(import.meta.env.VITE_APPWRITE_PROJECT),
  appwriteDatabaseId: String(import.meta.env.VITE_APPWRITE_DATABASE),
  appwriteCollectionId: String(import.meta.env.VITE_APPWRITE_COLLECTION),
  appwriteBucketId: String(import.meta.env.VITE_APPWRITE_BUCKET),
};

export default conf;
