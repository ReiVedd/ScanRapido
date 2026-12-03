import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function ScannerScreen({
  onCodigoLido,
  totalLidos,
  onAbrirHistorico,
}) {
  const [permission, requestPermission] = useCameraPermissions();
  const [escaneado, setEscaneado] = useState(false);
  const [ultimoCodigo, setUltimoCodigo] = useState('');
  const [lanterna, setLanterna] = useState(false);

  if (!permission) {
    return (
      <View style={styles.centralizado}>
        <Text style={styles.textoInfo}>Verificando permissão da câmera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.centralizado}>
        <Text style={styles.tituloPermissao}>Acesso à câmera necessário</Text>
        <Text style={styles.textoInfo}>
          Para ler QR Codes, o aplicativo precisa usar a câmera do seu aparelho.
        </Text>

        {permission.canAskAgain ? (
          <TouchableOpacity
            style={styles.botaoPrincipal}
            onPress={requestPermission}
          >
            <Text style={styles.textoBotao}>Permitir Câmera</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.botaoPrincipal}
            onPress={() => Linking.openSettings()}
          >
            <Text style={styles.textoBotao}>Abrir Configurações</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  function handleBarcodeScanned({ data }) {
    setEscaneado(true);
    setUltimoCodigo(data);
    onCodigoLido(data);
  }

  async function abrirLink(texto) {
    try {
      await Linking.openURL(texto);
    } catch {
      Alert.alert('Erro', 'Não foi possível abrir este endereço.');
    }
  }

  const ehLink =
    ultimoCodigo.startsWith('http://') || ultimoCodigo.startsWith('https://');

  return (
    <View style={styles.container}>
      <View style={styles.cameraContainer} collapsable={false}>
        <CameraView
          style={styles.camera}
          facing="back"
          enableTorch={lanterna}
          barcodeScannerSettings={{
            barcodeTypes: ['qr'],
          }}
          onBarcodeScanned={escaneado ? undefined : handleBarcodeScanned}
          onMountError={(error) =>
            Alert.alert(
              'Erro na câmera',
              error?.message || 'Não foi possível exibir a imagem da câmera.'
            )
          }
        />

        <View style={styles.overlay} pointerEvents="none">
          <View style={styles.mira} />
          <Text style={styles.dica}>
            {escaneado ? 'QR Code capturado!' : 'Aponte a câmera para um QR Code'}
          </Text>
        </View>
      </View>

      <View style={styles.painel}>
        {ultimoCodigo ? (
          <View style={styles.cardResultado}>
            <Text style={styles.rotulo}>Último código lido:</Text>
            <Text style={styles.conteudoLido} numberOfLines={2}>
              {ultimoCodigo}
            </Text>

            <View style={styles.linhaBotoes}>
              <TouchableOpacity
                style={styles.botaoPrincipal}
                onPress={() => setEscaneado(false)}
              >
                <Text style={styles.textoBotao}>Ler novamente</Text>
              </TouchableOpacity>

              {ehLink && (
                <TouchableOpacity
                  style={styles.botaoLink}
                  onPress={() => abrirLink(ultimoCodigo)}
                >
                  <Text style={styles.textoBotao}>Abrir link</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ) : (
          <Text style={styles.textoAguardando}>
            Nenhum código lido ainda nesta sessão.
          </Text>
        )}

        <View style={styles.linhaBotoes}>
          <TouchableOpacity
            style={styles.botaoSecundario}
            onPress={() => setLanterna((estado) => !estado)}
          >
            <Text style={styles.textoBotao}>
              {lanterna ? 'Desligar Lanterna' : 'Ligar Lanterna'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoHistorico}
            onPress={onAbrirHistorico}
          >
            <Text style={styles.textoBotao}>Histórico ({totalLidos})</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  centralizado: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  tituloPermissao: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  textoInfo: {
    fontSize: 15,
    color: '#CBD5E1',
    textAlign: 'center',
    marginBottom: 20,
  },
  cameraContainer: {
    flex: 1,
    width: '100%',
    position: 'relative',
  },
  camera: {
    flex: 1,
    width: '100%',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mira: {
    width: 220,
    height: 220,
    borderWidth: 3,
    borderColor: '#38BDF8',
    borderRadius: 16,
    backgroundColor: 'transparent',
  },
  dica: {
    marginTop: 16,
    color: '#FFFFFF',
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
    fontSize: 14,
  },
  painel: {
    backgroundColor: '#1E293B',
    padding: 16,
    gap: 12,
  },
  cardResultado: {
    backgroundColor: '#0F172A',
    padding: 12,
    borderRadius: 10,
    gap: 8,
  },
  rotulo: {
    color: '#94A3B8',
    fontSize: 12,
  },
  conteudoLido: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '600',
  },
  textoAguardando: {
    color: '#94A3B8',
    textAlign: 'center',
    paddingVertical: 8,
  },
  linhaBotoes: {
    flexDirection: 'row',
    gap: 10,
  },
  botaoPrincipal: {
    flex: 1,
    backgroundColor: '#0284C7',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoLink: {
    backgroundColor: '#16A34A',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoSecundario: {
    flex: 1,
    backgroundColor: '#334155',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoHistorico: {
    flex: 1,
    backgroundColor: '#4F46E5',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});