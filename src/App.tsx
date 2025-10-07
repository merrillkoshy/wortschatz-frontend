import {
  Button,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { addWord, fetchWords } from "./api/words";
import type { WordEntry } from "./types/word";

export default function App() {
  const [words, setWords] = useState<WordEntry[]>([]);
  const [german, setGerman] = useState("");
  const [english, setEnglish] = useState("");

  useEffect(() => {
    fetchWords().then(setWords);
  }, []);

  const handleAdd = async () => {
    if (!german || !english) return;
    const newWord = await addWord({ german, english });
    setWords([...words, newWord]);
    setGerman("");
    setEnglish("");
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Wortschatz
      </Typography>

      <TextField
        label="German"
        value={german}
        onChange={(e) => setGerman(e.target.value)}
        sx={{ mr: 1 }}
      />
      <TextField
        label="English"
        value={english}
        onChange={(e) => setEnglish(e.target.value)}
        sx={{ mr: 1 }}
      />
      <Button variant="contained" onClick={handleAdd}>
        Add
      </Button>

      <TableContainer component={Paper} sx={{ mt: 4 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>German</TableCell>
              <TableCell>English</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {words.map((w) => (
              <TableRow key={w.id}>
                <TableCell>{w.id}</TableCell>
                <TableCell>{w.german}</TableCell>
                <TableCell>{w.english}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}
