import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: '#EEF4F1' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#14443A', marginBottom: 16 },
  input: { backgroundColor: '#FFFFFF', color: '#14443A', borderRadius: 8, padding: 12, marginBottom: 10 },
  button: { backgroundColor: '#1F7A64', borderRadius: 8, padding: 14, alignItems: 'center', marginBottom: 16 },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold' },
  item: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 8, padding: 14, marginBottom: 8 },
  itemText: { flex: 1, fontSize: 16, color: '#14443A' },
  edit: { color: '#1F5FA8', marginLeft: 14 },
  delete: { color: '#B3261E', marginLeft: 14 },
  empty: { textAlign: 'center', color: '#5B6F69', marginTop: 30 },
});
