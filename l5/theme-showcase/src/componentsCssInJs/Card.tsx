import styled from '@emotion/styled'

export const Card = styled.div`
    border-radius: 12px;
    padding: 24px;
    border: 1px solid;
    background: ${({ theme }) => theme.cardBg};
    border-color: ${({ theme }) => theme.cardBorder};
`

export const Heading = styled.h3`
    margin: 0 0 10px;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
     color: ${({ theme }) => theme.heading};
`