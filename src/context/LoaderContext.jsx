import { createContext, useContext, useState } from "react";

const LoaderContext = createContext();

export const LoaderProvider = ({ children }) => {

    const [loadingFinished, setLoadingFinished] = useState(false);

    return (

        <LoaderContext.Provider
            value={{
                loadingFinished,
                setLoadingFinished,
            }}
        >
            {children}
        </LoaderContext.Provider>

    );

};

export const useLoader = () => useContext(LoaderContext);