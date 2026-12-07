<?php

namespace App\Enums;

/**
 * Where a lead (contact-form enquiry) sits in the sales pipeline.
 */
enum LeadStatus: string
{
    case New = 'new';
    case Contacted = 'contacted';
    case Qualified = 'qualified';
    case ProposalSent = 'proposal_sent';
    case Won = 'won';
    case Lost = 'lost';
}
