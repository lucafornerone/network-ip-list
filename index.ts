import { v4DefaultGateway } from 'network-default-gateway';

const IPV4_BIT_LENGTH = 32;

/**
 * Enum that defines different types of network elements
 *
 * - `NetworkID`: Refers to the network identifier address that defines the network itself
 * - `Gateway`: Refers to the network gateway, which routes traffic between networks
 * - `CurrentDevice`: Refers to the device's own IP address in the network
 * - `Broadcast`: Refers to the broadcast address used to send data to all devices in the network
 *
 * @enum {string}
 */
export enum NetworkElement {
  NetworkID = 'network-id',
  Gateway = 'gateway',
  CurrentDevice = 'current-device',
  Broadcast = 'broadcast',
}

/**
 * Generate ip list on IPv4 interface
 *
 * This function generates a list of subnet IPv4 addresses on the current network
 *
 * Optionally, specific network elements (network ID, gateway, broadcast or the device's own IP) can be included in the list
 *
 * @example
 * ```typescript
 * const ipList = await v4IpList();
 * console.log(ipList); // ['192.168.1.2', '192.168.1.3', '192.168.1.4', ... ]
 * ```
 *
 * @param {Object} [options] - Optional configuration for including specific network elements
 * @param {NetworkElement[]} [options.include] - An array of network elements (see NetworkElement enum) to include in the list
 *
 * @returns {Promise<string[]>} A promise that resolves to an array of IPv4 addresses as strings
 */
export async function v4IpList(
  options: { include: NetworkElement[] } = { include: [] }
): Promise<string[]> {
  const { gateway, ip, prefixLength } = await v4DefaultGateway();

  // total addresses available in current network
  const totalAddresses = Math.pow(2, IPV4_BIT_LENGTH - prefixLength);

  const networkId = calculateNetworkId(gateway, prefixLength);
  let ipList = v4GenerateIpRange(networkId, totalAddresses);

  if (!options.include.includes(NetworkElement.NetworkID)) {
    // the network ID address is the first IP of the subnet
    ipList.shift();
  }

  if (!options.include.includes(NetworkElement.Gateway)) {
    ipList = ipList.filter((ipAddress) => ipAddress !== gateway);
  }

  if (!options.include.includes(NetworkElement.CurrentDevice)) {
    ipList = ipList.filter((ipAddress) => ipAddress !== ip);
  }

  if (!options.include.includes(NetworkElement.Broadcast)) {
    // the broadcast address is the last IP of the subnet
    ipList.pop();
  }

  return ipList;
}

/**
 * Calculate the network ID for an IPv4 address
 *
 * This function derives the base network address by applying a bitwise AND between the given `subnetIp` and the subnet mask generated from `prefixLength`
 *
 * @param {string} subnetIp - The IPv4 address within the subnet
 * @param {number} prefixLength - The CIDR prefix length
 *
 * @returns {string} The calculated IPv4 network ID
 */
function calculateNetworkId(subnetIp: string, prefixLength: number): string {
  const ipOctets = subnetIp.split('.').map(Number);

  // build the subnet mask
  const binaryMask = '1'.repeat(prefixLength).padEnd(IPV4_BIT_LENGTH, '0');

  // convert binary mask into decimal octets
  const maskOctets = [
    parseInt(binaryMask.slice(0, 8), 2),
    parseInt(binaryMask.slice(8, 16), 2),
    parseInt(binaryMask.slice(16, 24), 2),
    parseInt(binaryMask.slice(24, 32), 2),
  ];

  // apply bitwise AND between IP and mask octets to get the Network ID
  const networkOctets = ipOctets.map((ipPart, index) => {
    const maskPart = maskOctets[index];
    return ipPart & maskPart;
  });

  return networkOctets.join('.');
}

/**
 * Generate a list of IPv4 addresses within the specified range
 *
 * This function creates a list of `n` consecutive IPv4 addresses starting from the given `ip`
 *
 * @param {string} ip - The starting IPv4 address
 * @param {number} n - The number of IPv4 addresses to generate
 *
 * @returns {string[]} A list containing the generated IPv4 addresses
 */
function v4GenerateIpRange(ip: string, n: number): string[] {
  const ipParts = ip.split('.').map(Number);
  const ipList = [];

  for (let i = 0; i < n; i++) {
    ipList.push(ipParts.join('.'));
    ipParts[3]++;
    for (let j = 3; j >= 0; j--) {
      if (ipParts[j] > 255) {
        ipParts[j] = 0;
        ipParts[j - 1]++;
      }
    }
  }

  return ipList;
}
