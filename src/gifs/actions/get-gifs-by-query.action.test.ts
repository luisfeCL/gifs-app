import { describe, expect, test, beforeEach, vi } from "vitest";
import axiosMockAdapater from 'axios-mock-adapter';

import { giphyApi } from "../api/giphy.api";

import { getGifsByQuery } from "./get-gifs-by-query.action";
import { giphySearchResponseMock } from '../../../test/giphy.response.data'

describe('getGifsByQuery', () => {
    let mock = new axiosMockAdapater(giphyApi);

    beforeEach(() => {
        mock = new axiosMockAdapater(giphyApi);
    });

    test('should return a list of gifs', async () => {
        mock.onGet('/search').reply(200, giphySearchResponseMock);
        const gifs = await getGifsByQuery('goku');

        expect(gifs.length).toBe(10);

        gifs.forEach( gif => {
            expect( typeof gif.id ).toBe('string');
            expect( typeof gif.title ).toBe('string');
            expect( typeof gif.url ).toBe('string');
            expect( typeof gif.height ).toBe('number');
            expect( typeof gif.width ).toBe('number');
        })
    });

    test('should return an empty list of gifs if query is empty', async () => {
        mock.restore();
        const gifs = await getGifsByQuery('');
        
        expect(gifs.length).toBe(0);
    });

    test('should handle error when he API returns an error', async () => {
        const consoleErrorSpy = vi.spyOn(console, 'error')
            .mockImplementation(() => {})

        mock.onGet('/search').reply(400, { data:{ message: 'Bad Request'} });
        const gifs = await getGifsByQuery('goku');
        
        console.log( gifs );

        expect(gifs.length).toBe( 0 );
        expect(consoleErrorSpy).toHaveBeenCalled();
        expect(consoleErrorSpy).toHaveBeenCalledTimes(1);
        expect(consoleErrorSpy).toHaveBeenCalledWith( expect.anything() );
    });
})