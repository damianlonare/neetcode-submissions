class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const counts = new Map<number, number>();
        const bucket = new Map<number, number[]>();
        const results = [];

        for(let i=0; i<nums.length; i++) {
            const times = counts.get(nums[i]) ?? 0;
            counts.set(nums[i], times + 1);
        }

        for(const [key, value] of counts) {
            const found = bucket.get(value);

            if (found) {
                bucket.set(value, [...found, key]);
            } else {
                bucket.set(value, [key]);
            }
            
        }

        for(let y=nums.length; y>0; y--) {
            if (k === 0)  break;

            for(const [key, array] of bucket) {
                if (y !== key) continue;

                for(const n of array) {
                    results.push(n);
                    k--;
                }
            }
        }

        return results;
    }
}
