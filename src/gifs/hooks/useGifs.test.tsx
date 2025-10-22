import { renderHook, act } from "@testing-library/react";
import { describe, test, expect, vi, beforeEach } from "vitest";
import { usegifs } from "./usegifs";

import * as gifActions from '../actions/get-gifs-by-query.action'

import { mockGifs } from '../../../test/mockGifs.data';

describe('useGifs', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    });

    test('should return default values and methods', () => {
        const { result } = renderHook( () => usegifs())

        expect(result.current.gifs.length).toBe(0)
        expect(result.current.previousTerms.length).toBe(0);
        expect(result.current.handleSearch).toBeDefined();
        expect(result.current.handleTermClick).toBeDefined();
    });

    test('should return a list of gifs', async () => {
        vi.spyOn(gifActions, 'getGifsByQuery').mockResolvedValue( mockGifs );
        const { result } = renderHook(() =>  usegifs() );

        await act(async () => {
            await result.current.handleSearch('goku');
        });

        expect( result.current.gifs.length ).toBe( 10 );
        expect( gifActions.getGifsByQuery ).toHaveBeenCalledWith( 'goku' );
        expect( gifActions.getGifsByQuery ).toHaveBeenCalledTimes( 1 );
    });

    test('should return a list of gifs when handleTermClicked is called', async () => {
        vi.spyOn(gifActions, 'getGifsByQuery').mockResolvedValue(mockGifs);
        
        const { result } = renderHook(() => usegifs())

        await act(async () => {
            await result.current.handleTermClick('goku');
        })

        expect(result.current.gifs.length).toBe(10);
        expect(gifActions.getGifsByQuery).toHaveBeenCalledWith('goku');
        expect(gifActions.getGifsByQuery).toHaveBeenCalledTimes(1);
    });

    test('should return a list of gifs from cache', async () => {
        const getGifsSpy = vi.spyOn(gifActions, 'getGifsByQuery').mockResolvedValue(mockGifs);
        const { result } = renderHook(() => usegifs());
        
        await act(async () => {
            await result.current.handleTermClick('goku');
        });
        
        expect(result.current.gifs.length).toBe(10);
        expect(getGifsSpy).toHaveBeenCalledTimes(1);
        
        await act(async () => {
            await result.current.handleTermClick('goku');
        })
        
        expect(result.current.gifs.length).toBe(10);
        expect(getGifsSpy).toHaveBeenCalledTimes(1);
    });

    test('should return not more than 7 previous terms', async () => {
        const { result } = renderHook(() => usegifs())
        const searches = ['goku1', 'goku2', 'goku3', 'goku4', 'goku5', 'goku6', 'goku7', 'goku8', 'goku9'];
        
        vi.spyOn(gifActions, 'getGifsByQuery').mockResolvedValue([]);
        
        for (const search of searches) {
            await act(async () => {
                await result.current.handleSearch(search);
            });
        }

        expect( result.current.previousTerms.length ).toBe(8);
        expect( result.current.previousTerms[0] ).toBe('goku9');
        expect( result.current.previousTerms[7] ).toBe('goku2');
    });
    test('should not add duplicate terms to previousTerms', async () => {
        vi.spyOn(gifActions, 'getGifsByQuery').mockResolvedValue(mockGifs);
        const { result } = renderHook(() => usegifs());
        
        await act(async () => {
            await result.current.handleSearch('goku');
        })
        
        expect(result.current.previousTerms.length).toBe(1);
        
        await act(async () => {
            await result.current.handleSearch('goku');
        })
        
        expect(result.current.previousTerms.length).toBe(1);
    });

     test('should not search if query is empty or whitespace', async () => {
        const getGifsSpy = vi.spyOn(gifActions, 'getGifsByQuery').mockResolvedValue(mockGifs);
        
        const { result } = renderHook(() => usegifs());
        
        await act(async () => {
            await result.current.handleSearch('   ');
        })
        
        expect( getGifsSpy ).not.toHaveBeenCalled();
        expect( result.current.previousTerms.length ).toBe( 0 );
        expect( result.current.gifs.length ).toBe( 0 );
    });
});