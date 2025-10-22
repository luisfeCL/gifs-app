import { describe, test, expect, vi, beforeEach } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { MyCounterApp } from "./myCounterApp";

const handleAddMock = vi.fn()
const handleSubtractMock = vi.fn()
const handleResetMock = vi.fn()

vi.mock('../hooks/useCounter', () => ({
    useCounter: () => ({
        counter:40,
        handleAdd: handleAddMock,
        handleReset: handleResetMock,
        handleSubtract: handleSubtractMock
    })
}))

describe('MyCounterApp', () => {

    beforeEach(() => {vi.clearAllMocks()})

    test('should render the component properly', () => {
        render(<MyCounterApp/>);
        screen.debug();
        expect(screen.getByRole('heading', {level: 1}).innerHTML).toContain(`counter: 40`)
        
        expect(screen.getByRole('button', {name: '+1'}).innerHTML).toBeDefined();
        expect(screen.getByRole('button', {name: '-1'}).innerHTML).toBeDefined();
        expect(screen.getByRole('button', {name: 'reset'}).innerHTML).toBeDefined();
    })

    test('should call handleAdd when button is clicked', ()=> {
        render(<MyCounterApp/>);
        const button = screen.getByRole('button', {name: '+1'});

        fireEvent.click(button);

        expect(handleAddMock).toHaveBeenCalled();
        expect(handleSubtractMock).not.toHaveBeenCalled();
        expect(handleResetMock).not.toHaveBeenCalled();
    });
    
    test('should call handleReset when button is clicked', ()=> {
        render(<MyCounterApp/>);
        const button = screen.getByRole('button', {name: 'reset'});

        // console.log(button.innerHTML)
        fireEvent.click(button);

        expect(handleResetMock).toHaveBeenCalled();
        expect(handleAddMock).not.toHaveBeenCalled();
        expect(handleSubtractMock).not.toHaveBeenCalled();
    });
    
    test('should call handleSubtract when button is clicked', ()=> {
        render(<MyCounterApp/>);
        const button = screen.getByRole('button', {name: '-1'});

        // console.log(button.innerHTML)
        fireEvent.click(button);

        expect(handleResetMock).not.toHaveBeenCalled();
        expect(handleAddMock).not.toHaveBeenCalled();
        expect(handleSubtractMock).toHaveBeenCalled();
    });
})


