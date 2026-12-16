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
            const length = strs[i].length;

            if(strs.length > 1) {
                if (i===0) {
                    response += value+divider;
                } else if (i === (strs.length-1)) {
                    response += value+divider;
                } else {
                    response += value+divider;
                }
            } else {
                response += value;
            }
        }

        console.log('hey', response);

        return response;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        if(str === 'á') return [];
        /*
        let arrayInfo: string[] = str.split('#');
        arrayInfo.pop();
        */
        let response: string[] = str.split('á');

        if(response.length > 1) {
            response.pop();
        }
        
        // const onlyDigits = (s:string) => /^\d+$/.test(s);

/*
        for(let i=0; i<arrayInfo.length; i++) {
            const digit = onlyDigits(arrayInfo[i]);
            console.log(digit);
            if(digit) {

            }
        }
*/
        return response;
    }
}
