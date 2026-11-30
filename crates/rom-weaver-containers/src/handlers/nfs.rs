// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
use super::nod_shared::nod_extract_only_handler;
use super::*;

nod_extract_only_handler!(NFS_NOD_CORE, NfsContainerHandler, &NFS, NodFormat::Nfs);
