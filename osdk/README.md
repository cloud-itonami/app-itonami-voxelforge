<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-voxelforge — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-voxelforge-v1`
- **Display Name**: VoxelForge Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `voxelforgeOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `voxelforgeOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorIdentity` (PK: `entityId`) — A registered participant in the Voxelforge network, identified by a DID (Decentralized Identifier) and associated with a PDS (Personal Data Store) endpoint.
- `VoxelMesh` (PK: `entityId`) — A registered 3D voxel mesh artifact within the Voxelforge network, tracked by CID and IPNS path.
- `VoxelNode` (PK: `entityId`) — A node in the Voxelforge IPFS/IPNS network that stores and serves voxel content.
- `RenderPipeline` (PK: `entityId`) — A configured rendering pipeline that processes voxel meshes into publication-ready artifacts.
- `ContractTestSuite` (PK: `entityId`) — A suite of contract tests that validate Voxelforge artifacts against governance rules before publication.
- `PublicationRecord` (PK: `entityId`) — An immutable record of a published artifact on the Voxelforge network, binding CID, IPNS path, and publishing nodes.
