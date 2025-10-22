
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { SearchBar } from "./SearchBar";

describe('SearchBar', () => {
    test('Should render properly', () => {
        const { container } = render(<SearchBar onQuery={ () => {} }/>)

        expect( container ).toMatchSnapshot();
        expect( screen.getByRole( 'textbox' )).toBeDefined();
        expect( screen.getByRole( 'button' )).toBeDefined();
    });

    test('should call onQuery with the correct value after 700ms', async () => {
        const onQuery = vi.fn();
        render(<SearchBar onQuery={onQuery}/>);

        const input = screen.getByRole('textbox');
        fireEvent.change(input, {target: { value:'test' }});
        
        await waitFor(() => {
            expect(onQuery).toHaveBeenCalled();
            expect(onQuery).toHaveBeenCalledWith('test');
        });
    });
    
    test('should call only once with the last value (debounce)', async () => {
        const onQuery = vi.fn();
        render(<SearchBar onQuery={onQuery}/>);
        
        const input = screen.getByRole('textbox');
        fireEvent.change(input, {target: { value:'t' }});
        fireEvent.change(input, {target: { value:'te' }});
        fireEvent.change(input, {target: { value:'tes' }});
        fireEvent.change(input, {target: { value:'test' }});
        
        await waitFor(() => {
            expect(onQuery).toHaveBeenCalledTimes(1)
            expect(onQuery).toHaveBeenCalledWith('test')
        })
    });

    test('should call onQuery whetn button clicked with the input value', () => {
        const onQuery = vi.fn();
        render(<SearchBar onQuery={onQuery}/>);
        
        const input = screen.getByRole('textbox');
        const button = screen.getByRole('button');
        
        fireEvent.change(input, {target: { value:'test' }});
        fireEvent.click(button);
        
        expect(onQuery).toHaveBeenCalledTimes(1);
        expect(onQuery).toHaveBeenCalledWith('test')
        
    });
    
    test('should the input has the correct placeholder value', () => {
        const placeholder = 'placeholder'

        render(<SearchBar onQuery={() => {}} placeholder={ placeholder } />);

        expect(screen.getByPlaceholderText(placeholder)).toBeDefined()
    });
})