import React, { CSSProperties } from "react";

/** The round PATh logo. */
const Icon = ({ size = "56px" }: { size?: CSSProperties['height'] }) => {
	return (
		// eslint-disable-next-line @next/next/no-img-element
		<img
			src="/images/logo/Logo_Round_Med.png"
			alt="PATh — Partnership to Advance Throughput Computing"
			width={300}
			height={300}
			style={{ height: size, width: "auto", display: 'block' }}
		/>
	);
};

export default Icon;
