import { describe, test, expect } from "vitest";
import {  render, screen } from '@testing-library/react'

import { CustomHeader  } from "./CustomHeader";

const title = 'Título de prueba';
const description = 'Descripción de prueba';

describe('CustomHeader', () => {

    test('Should render the title correctly', () => {
        render( <CustomHeader title={ title }/>)

        expect( screen.getByText(title) ).toBeDefined()
    })
    
    test('Should render the description if provided', () => {
        render( <CustomHeader title={ title } description={ description }/>)      

        expect( screen.getByRole('paragraph')).toBeDefined()
    })

    test('Should not render descriptions. when not provided', () => {
        const {container} = render( <CustomHeader title={ title }/>);

        const divElement = container.querySelector('.content-center')
        const description = divElement?.querySelector('p')

        expect( description ).toBeNull()

    })
})