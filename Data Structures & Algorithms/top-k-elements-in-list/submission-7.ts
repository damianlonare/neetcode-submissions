class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const counts = new Map<number, number>();
        const bucket = new Map<number, number[]>();
        const results = <number[]>[];

        for(const n of nums) {
            const times = counts.get(n) ?? 0;
            counts.set(n, times + 1);
        }

        for(const [key, value] of counts) {
            const found = bucket.get(value);

            if (found) {
                found.push(key); // mutate in place instead of copying.
            } else {
                bucket.set(value, [key]);
            }
            
        }

        for(let y=nums.length; y>0; y--) {
            if (results.length === k) break;
            const arrayFound = bucket.get(y);
            if (!arrayFound) continue;

            for(const n of arrayFound) {
                results.push(n);
            }
        }

        return results;
    }
}
