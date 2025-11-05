import { useEffect, useState } from "react"
import "./app.css"

export const App = () => {
	const [todos, setTodos] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		setIsLoading(true);
        fetch('https://jsonplaceholder.typicode.com/todos')
            .then((loadedData) => loadedData.json())
            .then((loadedProducts) => {
                setTodos(loadedProducts);
            })
            .finally(() => setIsLoading(false));
	}, [])

	return <div class="app">
		{isLoading ? (
                <div className="loader"></div>
            ) : (
                todos.map(({ id, title, completed}) => (
					<div key={id} className="todo-card">
						<span className="todo-title">
							{title}
						</span>
						<span className={`todo-status ${completed ? 'completed' : 'pending'}`}>
							{completed ? "✅ Выполнен" : "⏳ Не выполнен"}
						</span>
					</div>
                ))
            )}
	</div>
}
