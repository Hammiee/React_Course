import './filterBar.css'

type BottomBarProps = {
    filter: string;
    setFilter:  React.Dispatch<React.SetStateAction<string>>;
    setIncomplete: React.Dispatch<React.SetStateAction<boolean>>;
    showIncomplete: boolean;
    numberOfTasks: number;
    numberOfCompleted: number;
}

function BottomBar({filter, setFilter, setIncomplete, showIncomplete, numberOfTasks, numberOfCompleted}: BottomBarProps){
    return(
        <div className='bottomBar'>
        <input
          placeholder="Filter tasks..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />

        <button onClick={() => setIncomplete(!showIncomplete)}>
          {showIncomplete ? "Show all" : "Show uncompleted"}
        </button>

        <div className='taskStats'>
          <span>Tasks: {numberOfTasks}</span>
          <span>Completed: {numberOfCompleted}</span>
        </div>
      </div>
    )
}

export default BottomBar;