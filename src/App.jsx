import { Applayout } from "./components/appLayout"
import { CryptoContextProvider } from "./context/crypto-context"

const App = () => {
	return (
		<CryptoContextProvider>
			<Applayout />
		</CryptoContextProvider>
	)
}

export default App
