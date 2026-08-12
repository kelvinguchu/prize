import {
  TbBarrel,
  TbBriefcase,
  TbBuildingFactory2,
  TbBuildingStore,
  TbDroplet,
  TbFlame,
  TbFlask,
  TbGasStation,
  TbTool,
  TbTruckDelivery,
} from 'react-icons/tb'
import type { IconType } from 'react-icons'

export type ServiceGroup = {
  id: string
  icon: IconType
  title: string
  items: ReadonlyArray<{ title: string; body: string }>
}

export const serviceGroups: ReadonlyArray<ServiceGroup> = [
  {
    id: 'mobile-fuelling',
    icon: TbTruckDelivery,
    title: 'Mobile fuelling',
    items: [
      {
        title: 'On-site fuel delivery',
        body: 'We provide fuel delivery to businesses, remote locations, and construction sites.',
      },
      {
        title: 'Emergency fuel supply',
        body: 'We offer emergency refuelling services for vehicles or machinery stranded in remote areas or experiencing fuel shortages.',
      },
    ],
  },
  {
    id: 'supply-distribution',
    icon: TbGasStation,
    title: 'Fuel supply & distribution',
    items: [
      {
        title: 'Bulk fuel supply',
        body: 'We deliver large quantities of fuel to commercial customers, including transport companies, construction companies, and industrial operations.',
      },
      {
        title: 'Fuel transportation & delivery',
        body: 'We transport fuel safely and efficiently to retailers, distributors, and large-scale clients across Kenya.',
      },
    ],
  },
  {
    id: 'oils-lubricants',
    icon: TbDroplet,
    title: 'Oils & lubricants',
    items: [
      {
        title: 'Motor & engine oils',
        body: 'We offer various grades of oil for different types of vehicles and machinery.',
      },
      {
        title: 'Industrial oils & lubricants',
        body: 'We provide oils and lubricants for heavy machinery, generators, and equipment used in industries such as agriculture, construction, and manufacturing.',
      },
      {
        title: 'Greases',
        body: 'We supply greases for industrial equipment and automotive use.',
      },
    ],
  },
  {
    id: 'fuel-storage',
    icon: TbBarrel,
    title: 'Fuel storage',
    items: [
      {
        title: 'Storage solutions',
        body: 'We support customers with dependable fuel-storage solutions suited to their operational requirements.',
      },
    ],
  },
  {
    id: 'energy-solutions',
    icon: TbFlame,
    title: 'Energy solutions',
    items: [
      {
        title: 'LPG sales',
        body: 'We sell liquefied petroleum gas for cooking, heating, and industrial use.',
      },
      {
        title: 'Solar-powered solutions',
        body: 'Our broader energy offering can include solar products such as solar-powered water heaters and generators.',
      },
    ],
  },
  {
    id: 'industrial-products',
    icon: TbFlask,
    title: 'Industrial petroleum products',
    items: [
      {
        title: 'Industrial chemicals & petroleum products',
        body: 'We offer specialised petroleum-based chemicals and products used in industrial processes, including solvents and petrochemical products.',
      },
    ],
  },
  {
    id: 'wholesale',
    icon: TbBuildingFactory2,
    title: 'Wholesale distribution',
    items: [
      {
        title: 'Commercial fuel supply',
        body: 'We provide fuel for organisations operating vehicle fleets, including transport companies, agricultural enterprises, and government institutions.',
      },
    ],
  },
  {
    id: 'franchise',
    icon: TbBriefcase,
    title: 'Station franchise services',
    items: [
      {
        title: 'Consulting for station setup',
        body: 'We assist individuals and companies wishing to build or manage fuel stations, including guidance on equipment and operations.',
      },
    ],
  },
  {
    id: 'convenience',
    icon: TbBuildingStore,
    title: 'Convenience store services',
    items: [
      {
        title: 'Retail products',
        body: 'Our service-station shops sell non-fuel items such as snacks, beverages, car accessories, and toiletries.',
      },
    ],
  },
  {
    id: 'maintenance',
    icon: TbTool,
    title: 'Vehicle & equipment maintenance',
    items: [
      {
        title: 'Basic vehicle repairs',
        body: 'Selected service stations may offer minor vehicle repairs and maintenance, such as air-filter replacement, battery checks, and wiper-blade installation.',
      },
    ],
  },
]
