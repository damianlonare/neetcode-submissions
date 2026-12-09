class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false;
        const sHashMap = new Map<string, number>();
        const tHashMap = new Map<string, number>();

        for(const a of s) {
            sHashMap.set(a, (sHashMap.get(a) ?? 0) + 1);
        }

        for(const b of t) {
            tHashMap.set(b, (tHashMap.get(b) ?? 0) + 1);
        }

        if (sHashMap.size !== tHashMap.size) return false; // ahora siempre se revisa


        for(const [key, value] of sHashMap) {
            if (!tHashMap.has(key) || tHashMap.get(key) !== value) return false;
        }

        return true;
    }
}
