import { Document, Page, Text, StyleSheet, pdf } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    padding: 40,
    fontFamily: 'Helvetica',
  },
  text: {
    fontSize: 11,
    marginBottom: 8,
    lineHeight: 1.5,
    textAlign: 'justify'
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    fontFamily: 'Helvetica-Bold'
  }
});

const MyDocument = ({ text, title }: { text: string, title: string }) => {
  // Split text by double newlines to create paragraphs
  const paragraphs = text.split('\n\n');

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>{title}</Text>
        {paragraphs.map((paragraph, index) => (
          <Text key={index} style={styles.text}>
            {paragraph.trim()}
          </Text>
        ))}
      </Page>
    </Document>
  );
};

export const downloadPDF = async (text: string, title: string, filename: string) => {
  const blob = await pdf(<MyDocument text={text} title={title} />).toBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 10_000); // Safari legge il file dopo il clic
};
