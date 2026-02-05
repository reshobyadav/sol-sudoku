export default function About() {
    return (
        <div>
            <h1 className="text-4xl font-bold mb-4 text-blue-700 px-10">About Sudoku Solver</h1>
            <h2 className="font-bold text-3xl text-blue-700 px-10 pb-5">Rules:</h2>
            <ul className="px-12 text-black text-2xl">
                <li className="p-1">
                    <span className="font-bold">Grid Structure:- </span>
                    <span className="">The standard Sudoku grid is 9×9, divided into 9 smaller 3×3 subgrids (boxes/blocks).</span>
                </li>
                <li className="p-1">
                    <span className="font-bold">Numbers Used:- </span>
                    <span className="">The puzzle uses the digits 1 to 9.Some numbers are pre-filled (called clues) and cannot be changed.</span>
                </li>
                <li className="p-1">
                    <span className="font-bold">Row Rule:- </span>
                    <span className="">Each row must contain the digits 1 to 9 exactly once (no repetition).</span>
                </li>
                <li className="p-1">
                    <span className="font-bold">Column Rule:- </span>
                    <span className="">Each column must also contain the digits 1 to 9 exactly once (no repetition).</span>
                </li>
                <li className="p-1">
                    <span className="font-bold">Box Rule:- </span>
                    <span className="">Each 3×3 subgrid must contain the digits 1 to 9 exactly once (no repetition).</span>
                </li>
                <li className="p-1">
                    <span className="font-bold">Uniqueness Rule:- </span>
                    <span className="">A number cannot be repeated in the same row, column, or 3×3 box.</span>
                </li>
                <li className="p-1">
                    <span className="font-bold">Empty Cells:- </span>
                    <span className="">Blank cells must be filled using logic (not guessing) while following the above rules.</span>
                </li>
                <li className="p-1">
                    <span className="font-bold">Single Solution Rule:- </span>
                    <span className="">A valid Sudoku puzzle has only one unique solution.</span>
                </li>
            </ul>
        </div>
    )
}