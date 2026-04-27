import Dexie, { type EntityTable } from 'dexie';
import { initial_data } from './data';

export interface Medication {
    id?: number;
    prescription: boolean;
    renewals_left: number;
    next_refill_date: string;
    refill_interval: number;
    refill_interval_type: string;
    unit: string;
    medication_name: string;
    concentration: string;
    dosage: number;
    recurrence_interval: number;
    recurrence_type: string;
}


const db = new Dexie('hrtracker_db') as Dexie & {
    medications: EntityTable<Medication, 'id'>
};

db.version(2).stores({
    medications: '++id, medication_name'
});

export { db };

