const TaskTracker = () => (
    <section id="center">
        <h1 className="text-3xl font-bold underline">Task Tracker</h1>
        <div>
          <input placeholder='Type task here'></input>
          <select>
            <option value="optionOne">Option 1</option>
            <option value="optionTwo">Option 2</option>
          </select>
          <button>Add</button>
        </div>
    </section>
)

export default TaskTracker;