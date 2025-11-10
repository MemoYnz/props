import { DataGrid } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';

class Student {
  constructor(id, name, age, isStudent) {
    this.id = id;
    this.name = name;
    this.age = age;
    this.isStudent = isStudent;
  }
}

const list = [
  new Student(1, 'Lewis', 38, true),
  new Student(2, 'John', 38, true),
  new Student(3, 'Mike', 38, false),
  new Student(4, 'Anna', 38, true),
  new Student(5, 'Alan', 38, false),
];

const columns = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'name', headerName: 'Name', width: 130 },
  { field: 'age', headerName: 'Age' , width: 90, },
  { field: 'student', headerName: 'Student', width: 160, },
];

const rows = list.map(element => ({
  id: element.id,
  name: element.name,
  age: element.age,
  student: element.isStudent ? "Yes" : "No"
}));

const paginationModel = { page: 0, pageSize: 5 };

function DataTable() {
  return (
    <Paper sx={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{ pagination: { paginationModel } }}
        pageSizeOptions={[5, 10]}
        checkboxSelection
        sx={{ border: 0 }}
      />
    </Paper>
  );
}

export default DataTable