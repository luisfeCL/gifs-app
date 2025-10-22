import {describe, test, expect} from 'vitest'
import { act, renderHook } from '@testing-library/react'

import { useCounter } from './useCounter'

describe('useCounter', () => {
    test( 'should initialize with 10 as default value', () => {
        const { result } = renderHook( () => useCounter() );

        expect( result.current.counter).toBe( 10 );
    });

    test( 'should initialize with 20 as default value', () => {
        const { result } = renderHook( () => useCounter( 20) );

        expect( result.current.counter).toBe( 20 );
    });

    test( 'should increment counter when handleAdd is called', () => {
        const { result } = renderHook( () => useCounter( ));

        act(() => {
            result.current.handleAdd();
        })

        expect( result.current.counter).toBe( 11 )
    })

    test( 'should decrement counter when handleSubtract is called', () => {
        const { result } = renderHook( () => useCounter( ));

        act(() => {
            result.current.handleSubtract();
        })

        expect( result.current.counter).toBe( 9 )
    })
    
    test( 'should reset counter when handleReset is called', () => {
        const { result } = renderHook( () => useCounter( ));

        act(() => {
            result.current.handleAdd();
        });

        act(() => {
            result.current.handleReset();
        });

        expect( result.current.counter).toBe( 10 )
    })
})