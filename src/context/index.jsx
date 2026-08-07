import TestsProvider from "./tests";


const RootContext = ({children}) => {
    return (
        <TestsProvider>
            {children}
        </TestsProvider>
    )
}

export {RootContext};