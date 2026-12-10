class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const seen = new Map<number, number>(); // complement -> index

        for (let i = 0; i < nums.length; i++) {
            const j = seen.get(nums[i]); // one lookup instead of has() + get()
            if (j !== undefined) return [j, i];
            seen.set(target - nums[i], i);
        }

        return []; // never reached (the problem promises one answer), but keeps TS happy
    }
}
