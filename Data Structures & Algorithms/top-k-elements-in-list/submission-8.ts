class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        // 1) Count how many times each number appears.
        const counts = new Map<number, number>();
        for(const n of nums) counts.set(n, (counts.get(n) ?? 0) + 1);

        // 2) buckets[f] = numbers that appear exactly f times.
        const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
        for(const [n, freq] of counts) buckets[freq].push(n);

        // 3) Walk from the highest frequency down; stop at k.
        const result: number[] = [];        
        for (let f = buckets.length - 1; f > 0; f--) {
            for (const n of buckets[f]) {
                result.push(n);
                if (result.length === k) return result; // early exit.
            }
        }

        return result;
    }
}
