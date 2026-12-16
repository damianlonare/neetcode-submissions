class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        if(strs.length === 0) return 'á';
        let response: string = '';

        for(let i=0; i<strs.length; i++) {
            const value = strs[i];
            const divider = 'á';

            if(strs.length > 1) {
                response += value+divider;
            } else {
                response += value;
            }
        }

        return response;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        if(str === 'á') return [];
        let response: string[] = str.split('á');

        if(response.length > 1) {
            response.pop();
        }
        
        return response;
    }
}
