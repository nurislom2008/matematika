import {CreateContext } from "react";

const Root = CreateContext();

const RootContext = ({children}) => {
    return (
        <Root.Provider>
            {children}
        </Root.Provider>
    )
}

export {RootContext};