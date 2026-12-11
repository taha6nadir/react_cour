import { useDispatch } from "react-redux";
import { increment } from "./features/counterSlice";
import { decrement } from "./features/counterSlice";
import { reset } from "./features/counterSlice";
import { useSelector } from "react-redux";

export const App = () => {
    const dispatch = useDispatch();

    const count = useSelector((state) => state.counter.count);

    return (
        <div>
            <p>{count}</p>
            <button onClick={() => dispatch(increment())}>
                Increment
            </button>
            <button onClick={() => dispatch(reset())}>
                Reset
            </button>
            <button onClick={() => dispatch(decrement())}>
                Decrement
            </button>
        </div>
    );
}