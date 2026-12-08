/*
Language: Msf
Author: Haolong Li <lisituoyefusiji@gmail.com>
Contributors:
Category: scientific
*/

export default function msf(hljs) {
	const TRANSPOSE_RE = "('|\\.')+"
	const TRANSPOSE = {
		relevance: 0,
		contains: [{ begin: TRANSPOSE_RE }],
	}

	return {
		name: 'Msf',
		keywords: {
			keyword: `break catch continue else elseif end for function global if local return rfile static struct try while `,
			literal: `pi c eps0 mu0 h hbar e`,
			built_in: `abs acos acosd add2dpolygon add2drect addanalysisgroup addarcsbend addarcwaveguide addcircle addcirclering addcompound addcone addcosinesbend adddipole addellipse addellipsering addequation addfde addfdfd addfdtd addfieldmonitor addgaussiansource addglobalvariable addgroup addimportsource addindexmonitor addjob addlineartaper addlinearwaveguide addmaterial addmesh addmodeport addmodesolver addmodesource addmonitor2dataset addparametervariable addplane addpoly addport addportgroup addpowermonitor addproperty addpyramid addrect addresultvariable addsector addsetupvariable addsidewallarc addsidewallbezier addsidewalllinear addsinesbend addsphere addstructuregroup addtaperedarcsbend addtaperedcosinesbend addtaperedsinesbend addtfsf addtimemonitor addtogroup addtriangle addvertex all almostequal angle any asin asind atan atan2 atan2d atand backsub balance cart2cyl cart2sph cd ceil cell changeworkpath chol chromaspacexy chromatch chromatchfun chromatchuv chromatchxy class clc clear clearall clearallglobalvariable clearfunctions clearglobalvariable clearjobs close close_all compan complement conj connect copy cos cosd cross ctan cumprod cumsum cyl2sph czt czt1d delete deleteall delvertex det dft diag diary diff disable disconnect disp dot eig enable entinfo error eval exist exp eye factor farfieldas farfieldeql farfieldeql2d fclose fft fft2 fftshift fftw figure filter find findnearest findpeaks findstr finite fix flip floor focusingfield fopen format fprintf fread frexp fseek fsymtab full fwrite get get_data get_dataset get_dipolepower get_electric get_fdtd_param get_fdtd_progress get_magnetic get_parent_data get_rawdata get_resource_info get_solver_data get_sourceintensity get_sourcenorm get_sourcepower get_struct_param get_sweep_opt_data get_units getenv getglobalvariable getline getmaterial getmaterialmodel getnamed getnumber getprogrampath getworkpath have_data have_sweep_opt_data hess hold_off hold_on ifft ifft2 imag image indexbyxy inf int integrate interp intersection inv iscolumn isempty isfield ishomogeneity isinf isnan isreal isrow issymm ldexp legend length lightsource linspace listjobs load load_ascii loaddatafile loadmatlabmatfile loadproject log log10 logspace lu lyap matrixdataset max maxi members mesh meshgrid min mini mnorm mod nan ndgrid nonparaxialGaussian norm num2str ode ones peaks permute pin pinv plot plotyy polar poly pow print printf prod putenv qr rand rank rcond read_ascii readb readgraph readm real rem removefromgroup removeport reshape rlim rmfield rot90 round run runanalysis runjobs runsetup save save_ascii savedatafile savematlabmatfile saveproject schur select selectall selectparent set set_fdtd_param set_struct_param setmaterial setnamed setstr show show_fdtd_param sign sin sind size sizeof smithchart solve solvemode sort sort2 sparse spconvert sph2cart sporder sprintf spwrite sqrt squeeze srand stop_run str2num strsplt strtod strtol subplot sum surf surfsph svd switchtoXYview switchtoZXview switchtoZYview switchtobackview switchtobottomview switchtofrontview switchtoleftview switchtorightview switchtotopview sylv symm system tan tand thetalim tic title tmpnam toc trace tril triu type union unpin unselectall vectorplot vpnorm what who whos write write_ascii writeb writem xlabel xlim y2lim ylabel ylabel2 ylim zeros zlabel NL RMembers Rdot add2dpoly add2visualizer addanalysisprop addanalysisresult addcustom adddevicemonitor adddftmonitor adddiffusion adddoping addgaussian addimportedsource addindex addring addmode addmodemonitor addphotoniccrystal addproperty addring adduserprop addwaveguide addwaveguide dl ds farfield2dintegrate farfieldline farfieldplane farfieldpolar getcommands getdata getdataset getdipolepower getelectric getmagnetic getparentdata getrawdata getresourceinfo getsolverdata getsourcelist gratingorder gratingordercount gratingperiod gratingu havedata runsweep saveh5file solar unstructureddataset visualize writeascii`,
		},
		illegal: '(//|"|#|/\\*|\\s+/\\w+)',
		contains: [
			{
				className: 'function',
				beginKeywords: 'function',
				end: '$',
				contains: [
					hljs.UNDERSCORE_TITLE_MODE,
					{
						className: 'params',
						variants: [
							{
								begin: '\\(',
								end: '\\)',
							},
							{
								begin: '\\[',
								end: '\\]',
							},
						],
					},
				],
			},
			{
				className: 'built_in',
				begin: /true|false/,
				relevance: 0,
				starts: TRANSPOSE,
			},
			{
				begin: '[a-zA-Z][a-zA-Z_0-9]*' + TRANSPOSE_RE,
				relevance: 0,
			},
			{
				className: 'number',
				begin: hljs.C_NUMBER_RE,
				relevance: 0,
				starts: TRANSPOSE,
			},
			{
				className: 'string',
				begin: "'",
				end: "'",
				contains: [{ begin: "''" }],
			},
			{
				begin: /\]|\}|\)/,
				relevance: 0,
				starts: TRANSPOSE,
			},
			{
				className: 'string',
				begin: '"',
				end: '"',
				contains: [{ begin: '""' }],
				starts: TRANSPOSE,
			},
			hljs.COMMENT('#', '$'),
		],
	}
}
