import express from 'express';
import helloWorldRoutes from './routes/helloWorldRoutes';

const app = express();
const port = process.env.PORT || 3000;

app.use('/', helloWorldRoutes);

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
