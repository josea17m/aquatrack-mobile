import { Technician } from '@/context/SessionContext';
import { auth, db } from '@/firebaseConfig';
import { signInAnonymously } from 'firebase/auth';
import { collection, getDocs } from 'firebase/firestore';

export const TechnicianService = {
  async getTechnicians(): Promise<Technician[]> {
    try {
      // Ensure user is authenticated (anonymously) to satisfy Firestore rules
      if (!auth.currentUser) {
        await signInAnonymously(auth);
      }

      // Assuming 'users' collection contains technicians.
      const querySnapshot = await getDocs(collection(db, 'users'));
      const technicians: Technician[] = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        // Map Firestore data to Technician interface
        technicians.push({
          id: doc.id,
          name: data.name || data.displayName || 'Unknown Technician',
        });
      });
      
      return technicians;
    } catch (error) {
      console.error('Error fetching technicians:', error);
      return [];
    }
  }
};
