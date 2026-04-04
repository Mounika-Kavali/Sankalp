const HeaderItemStyles = {
  infoItem: {
    display: 'flex',
    flexDirection: 'column',
    padding: 1,
    gap: '4px',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    minWidth: 0
  },
  infoLabel: {
    color: 'white',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    width: '100%'
  },
  infoValue: {
    color: 'white',
    fontWeight: 600,
    display: 'block',
    lineHeight: 1.4,
    maxWidth: '100%',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  }
};

export default HeaderItemStyles;
