import { Login } from "./components/auth/login"; 
import { Provider } from "react-redux";
import { store } from "./state/store";

export const App = () => {
    return(
        <Provider store={store}>
            <Login/>
        </Provider>
    )
}