class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const sortedChars = [];
        const hashMap = new Map<string, Array<string>>();
        const results = [];

        for(let i=0; i<strs.length; i++) {
            sortedChars.push([...strs[i]].sort().toString());
        }

        for(let y=0; y<sortedChars.length; y++) {
            const alreadyCreated = hashMap.get(sortedChars[y]);
            if(alreadyCreated) {
                hashMap.set(sortedChars[y], [...alreadyCreated, strs[y]]);
            } else {
                hashMap.set(sortedChars[y], [strs[y]]);
            }
        }

        for (const [key, value] of hashMap) {
            results.push(value);
        }

        return results;
    }
}
