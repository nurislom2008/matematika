import { createContext, useReducer } from "react";
import { reducer } from "./reducer";

const TestsContext = createContext();

const TestsProvider = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, {});
    
    return (
        <TestsContext.Provider value={{ state, dispatch }}>
            {children}
        </TestsContext.Provider>
    );
};

export default TestsProvider;