export interface Todo{
  id:number;
  text:string;
  completed:boolean;
  createdAt:string;
}

export interface TodoState{
  todos:Todo[];
  filter:'all' | 'active' | 'completed';
}

export interface AddTodoPayload{
  text:string;
}

export interface EditTodoPayload{
  id:number;
  text:string;
}