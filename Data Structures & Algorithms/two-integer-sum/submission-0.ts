class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const hashMap = new Map<number, number>();

        for(let i=0; i<nums.length; i++) {
            if(hashMap.has(nums[i])) {
                return [hashMap.get(nums[i]), i];
            } else {
                hashMap.set(target - nums[i], i);
            }
        }
    }
}
