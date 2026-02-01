import { Layout, Select, Space, Button, Modal, Drawer } from "antd"
import classes from "./header.module.css"
import { useCrypto } from "../../context/crypto-context"
import { useEffect, useState } from "react"
import CoinInfoModel from "../CoinInfoModel/CoinInfoModel"
import AddAssetForm from "../AddAssetForm"

const { Header } = Layout

function AppHeader() {
	const { crypto } = useCrypto()
	const [select, setSelect] = useState(false)
	const [modal, setModal] = useState(false)
	const [coin, setcoin] = useState(null)
	const [drawer, setDrawer] = useState(false)

	useEffect(() => {
		const keypress = event => {
			if (event.key === "/") {
				setSelect(prev => !prev)
			}
		}
		document.addEventListener("keypress", keypress)

		return () => document.removeEventListener("keypress", keypress)
	}, [])

	const handleSelect = value => {
		setcoin(crypto.find(c => c.id === value))
		setModal(true)
	}

	return (
		<Header className={classes.headerStyle}>
			<Select
				onClick={() => setSelect(prev => !prev)}
				open={select}
				onSelect={handleSelect}
				style={{ width: 250 }}
				value="Press / to open"
				options={crypto.map(coin => ({
					label: coin.name,
					value: coin.id,
					icon: coin.icon,
				}))}
				optionRender={option => (
					<Space>
						<img
							style={{ width: 20 }}
							src={option.data.icon}
							alt={option.data.label}
						/>{" "}
						{option.data.label}
					</Space>
				)}
			/>
			<Button type="primary" onClick={() => setDrawer(true)}>
				Add Asset
			</Button>

			<Modal
				closable={{ "aria-label": "Custom Close Button" }}
				open={modal}
				onCancel={() => setModal(false)}
				footer={null}
			>
				<CoinInfoModel coin={coin} />
			</Modal>

			<Drawer
				width={600}
				title="Add Asset"
				closable={{ "aria-label": "Close Button" }}
				onClose={() => setDrawer(false)}
				open={drawer}
				destroyOnHidden
			>
				<AddAssetForm onClose={() => setDrawer(false)} />
			</Drawer>
		</Header>
	)
}

export default AppHeader
