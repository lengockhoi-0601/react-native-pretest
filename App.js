
import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {
  const [noidung, setNoidung] = useState('');
  const [ketqua, setKetqua] = useState('Chưa lưu nội dung');

  // Hàm lưu
  const Luu = () => {
    let nd = noidung.trim();

    if (nd !== '') {
      setKetqua('Nội dung đã lưu: ' + nd);
    }
  };

  // Hàm xóa
  const Xoa = () => {
    setNoidung('');
    setKetqua('Chưa lưu nội dung');
  };

  return (
    <View style={{ padding: 20, marginTop: 50 }}>

      <Text style={{ fontSize: 25, fontWeight: 'bold' }}>
        Ghi nhớ nhanh
      </Text>

      <TextInput
        placeholder="Nhập nội dung..."
        value={noidung}
        onChangeText={setNoidung}
        style={{
          borderWidth: 1,
          padding: 10,
          marginTop: 20,
          marginBottom: 15
        }}
      />

      <Button title="Lưu" onPress={Luu} />

      <View style={{ marginTop: 10 }}>
        <Button title="Xóa" onPress={Xoa} />
      </View>

      <Text style={{ marginTop: 20, fontSize: 18 }}>
        {ketqua}
      </Text>

    </View>
  );
}
