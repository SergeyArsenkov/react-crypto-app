import { Layout, Card, Statistic, List, Typography, Tag } from "antd"
import classes from "./sider.module.css"
import { ArrowDownOutlined, ArrowUpOutlined } from "@ant-design/icons"
import { capitalize } from "../../utils"
import { useCrypto } from "../../context/crypto-context"

const { Sider } = Layout

function AppSider() {
	const { assets } = useCrypto()

	return (
		<Sider className={classes.siderStyle} width="25%">
			{assets.map(asset => (
				<Card
					key={`${asset.id}-${asset.date.toString()}`}
					variant="borderless"
					style={{ marginBottom: "1rem" }}
				>
					<Statistic
						title={capitalize(asset.id)}
						value={asset.totalAmount}
						precision={2}
						valueStyle={{ color: asset.grow ? "#3f8600" : "#bc6068" }}
						prefix={asset.grow ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
						suffix="$"
					/>
					<List
						size="small"
						dataSource={[
							{
								title: "Total profit:",
								value: asset.totalProfit,
								withTag: true,
							},
							{ title: "Asset amount:", value: asset.amount, isPlain: true },
							// { title: "Difference:", value: asset.growPercent },
						]}
						renderItem={item => (
							<List.Item>
								<span>{item.title}</span>
								<span>
									{item.withTag && (
										<Tag color={asset.grow ? "green" : "red"}>
											{asset.growPercent}%
										</Tag>
									)}
									{item.isPlain && (
										<Typography.Text style={{ color: "#e5e7eb" }}>
											{item.value}
										</Typography.Text>
									)}
									{!item.isPlain && (
										<Typography.Text type={asset.grow ? "success" : "danger"}>
											{item.value.toFixed(2)}$
										</Typography.Text>
									)}
								</span>
							</List.Item>
						)}
					/>
				</Card>
			))}
		</Sider>
	)
}

export default AppSider
