import path from 'node:path';
import {putout} from 'putout';
import {compileRule} from '../compile-rule/compile-rule.js';

const {assign} = Object;

const noop = () => '';

export const runRule = (ruleSource, source) => {
    const plugin = compileRule(ruleSource, {
        require: (name) => {
            if (name === 'path' || name === 'node:path')
                return path;
            
            return assign(putout, {
                putout,
            });
        },
    });
    
    plugin.report = plugin.report || noop;
    
    const {code} = putout(source, {
        cache: false,
        isTS: true,
        fixCount: 1,
        plugins: [
            ['redput', plugin],
        ],
    });
    
    return code;
};
