<script lang="ts">
    import { initial_data } from "./data";
	import { db, type Medication } from "./db";

    let form_data = $state(structuredClone(initial_data));
    let status: 'LOADING' | 'READY' = $state('LOADING');
    let loaded_id: number | undefined | null = $state(null);
    let all_medications: Medication[] = $state([]);

    const intervalTypes = ['hour', 'day', 'week', 'month', 'year'] as const;

    async function save() {
        const id = await db.medications.add($state.snapshot(form_data));
        loaded_id = id;
    }

    async function load_all_medications() {
        all_medications = await db.medications
            .orderBy('medication_name')
            .toArray();
    }

    $effect(() => {
        load_all_medications();
    })

</script>

<section> 
    <h1>HRTracker</h1>

    <div>
        <button onclick={save}>Save</button>
    </div>
    
    <div>
    <h2>Add or modify existing medictions</h2>
        <div>
            <div>
                <label for="prescription">Prescription?</label>
                <input type="checkbox" id="prescription" bind:checked={form_data.prescription}/>
            </div>
        {#if form_data.prescription }
            <div>
                <label for="renewals_left">Renewals Left</label>
                <input type="number" id="renewals_left" bind:value={form_data.renewals_left}/>
            </div>
            <div>
                <label for="next_refill_date">Next Refill Date</label>
                <input type="date" id="next_refill_date" bind:value={form_data.next_refill_date}/>
            </div>
            <div>
                <label for="refill_interval">Interval</label>
                <input type="number" id="refill_interval" bind:value={form_data.refill_interval}/>
            </div>
            <div>
                <label for="refill_interval_type">per</label>
                <select id="refill_interval_type" bind:value={form_data.refill_interval_type}>
                    {#each intervalTypes as type}
                        <option value={type}>{type}(s)</option>
                    {/each}
                </select>
            </div>
        {/if}
        </div>

        <div>
            <label for="medication_name">Medication Name</label>
            <input type="text" id="medication_name" bind:value={form_data.medication_name}/>
        </div>
        <div>
            <label for="concentration">Concentration</label>
            <input type="number" id="concentration" bind:value={form_data.concentration}/>
        </div>
        <div>
            <label for="unit">Medication Unit</label>
            <input type="string" id="unit" bind:value={form_data.unit}/>
        </div>
        <div>
            <label for="dosage">Dosage</label>
            <input type="number" id="dosage" bind:value={form_data.dosage}/>
        </div>
        <div>
            <label for="recurrence_interval">Once per </label>
            <input type="number" id="recurrence_interval" bind:value={form_data.recurrence_interval}/>
        </div>
        <div>
            <label for="recurrence_type">per</label>
            <select id="recurrence_type" bind:value={form_data.recurrence_type}>
                {#each intervalTypes as type}
                    <option value={type}>{type}(s)</option>
                {/each}
            </select>

        </div>
    </div>

</section>