import { Layout, Spin } from "antd"
import AppHeader from "./Header/AppHeader"
import AppSider from "./Sider/AppSider"
import Content from "./Content/AppContent"
import { useCrypto } from "../context/crypto-context"

export const Applayout = () => {
	const { loading } = useCrypto()

	if (loading) {
		return <Spin fullscreen />
	}

	return (
		<Layout>
			<AppHeader />
			<Layout>
				<AppSider />
				<Content />
			</Layout>
		</Layout>
	)
}
