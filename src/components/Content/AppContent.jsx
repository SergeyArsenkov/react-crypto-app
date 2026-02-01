import { Layout, Typography } from "antd"
import classes from "./content.module.css"
import { useCrypto } from "../../context/crypto-context"
import PortfolioChart from "../PortfolioChart"
import AssetsTable from "../AssetsTable"

const { Content } = Layout

function AppContent() {
	const { assets, crypto } = useCrypto()

	const cryptoPriceMap = crypto.reduce((acc, c) => {
		acc[c.id] = c.price
		return acc
	}, {})

	return (
		<Content className={classes.contentStyle}>
			<Typography.Title
				level={3}
				style={{ textAlign: "left", color: "#fff", marginLeft: "10px" }}
			>
				Portfolio:{" "}
				{assets
					.map(asset => asset.amount * cryptoPriceMap[asset.id])
					.reduce((acc, v) => (acc += v), 0)
					.toFixed(2)}
				$
			</Typography.Title>
			<PortfolioChart />
			<AssetsTable />
		</Content>
	)
}

export default AppContent
