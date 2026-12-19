import { useState } from "react";

const useSwitch = () => {
    const [value, setValue] = useState(false);

    const toggle = () => {
        setValue((prev) => !prev);
    };

    return [value, toggle];
};

export default useSwitch;